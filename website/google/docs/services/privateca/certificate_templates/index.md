--- 
title: certificate_templates
hide_title: false
hide_table_of_contents: false
keywords:
  - certificate_templates
  - privateca
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the certificate_templates resource in the google privateca service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>certificate_templates</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="certificate_templates" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.privateca.certificate_templates" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Identifier. The resource name for this CertificateTemplate in the format `projects/*/locations/*/certificateTemplates/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this CertificateTemplate was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A human-readable description of scenarios this template is intended for.</td>
</tr>
<tr>
    <td><CopyableCode code="identityConstraints" /></td>
    <td><code>object</code></td>
    <td>Optional. Describes constraints on identities that may be appear in Certificates issued using this template. If this is omitted, then this template will not add restrictions on a certificate's identity. (id: CertificateIdentityConstraints)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels with user-defined metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="maximumLifetime" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Optional. The maximum lifetime allowed for issued Certificates that use this template. If the issuing CaPool resource's IssuancePolicy specifies a maximum_lifetime the minimum of the two durations will be the maximum lifetime for issued Certificates. Note that if the issuing CertificateAuthority expires before a Certificate's requested maximum_lifetime, the effective lifetime will be explicitly truncated to match it.</td>
</tr>
<tr>
    <td><CopyableCode code="passthroughExtensions" /></td>
    <td><code>object</code></td>
    <td>Optional. Describes the set of X.509 extensions that may appear in a Certificate issued using this CertificateTemplate. If a certificate request sets extensions that don't appear in the passthrough_extensions, those extensions will be dropped. If the issuing CaPool's IssuancePolicy defines baseline_values that don't appear here, the certificate issuance request will fail. If this is omitted, then this template will not add restrictions on a certificate's X.509 extensions. These constraints do not apply to X.509 extensions set in this CertificateTemplate's predefined_values. (id: CertificateExtensionConstraints)</td>
</tr>
<tr>
    <td><CopyableCode code="predefinedValues" /></td>
    <td><code>object</code></td>
    <td>Optional. A set of X.509 values that will be applied to all issued certificates that use this template. If the certificate request includes conflicting values for the same properties, they will be overwritten by the values defined here. If the issuing CaPool's IssuancePolicy defines conflicting baseline_values for the same properties, the certificate issuance request will fail. (id: X509Parameters)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this CertificateTemplate was updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Identifier. The resource name for this CertificateTemplate in the format `projects/*/locations/*/certificateTemplates/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this CertificateTemplate was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A human-readable description of scenarios this template is intended for.</td>
</tr>
<tr>
    <td><CopyableCode code="identityConstraints" /></td>
    <td><code>object</code></td>
    <td>Optional. Describes constraints on identities that may be appear in Certificates issued using this template. If this is omitted, then this template will not add restrictions on a certificate's identity. (id: CertificateIdentityConstraints)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels with user-defined metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="maximumLifetime" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Optional. The maximum lifetime allowed for issued Certificates that use this template. If the issuing CaPool resource's IssuancePolicy specifies a maximum_lifetime the minimum of the two durations will be the maximum lifetime for issued Certificates. Note that if the issuing CertificateAuthority expires before a Certificate's requested maximum_lifetime, the effective lifetime will be explicitly truncated to match it.</td>
</tr>
<tr>
    <td><CopyableCode code="passthroughExtensions" /></td>
    <td><code>object</code></td>
    <td>Optional. Describes the set of X.509 extensions that may appear in a Certificate issued using this CertificateTemplate. If a certificate request sets extensions that don't appear in the passthrough_extensions, those extensions will be dropped. If the issuing CaPool's IssuancePolicy defines baseline_values that don't appear here, the certificate issuance request will fail. If this is omitted, then this template will not add restrictions on a certificate's X.509 extensions. These constraints do not apply to X.509 extensions set in this CertificateTemplate's predefined_values. (id: CertificateExtensionConstraints)</td>
</tr>
<tr>
    <td><CopyableCode code="predefinedValues" /></td>
    <td><code>object</code></td>
    <td>Optional. A set of X.509 values that will be applied to all issued certificates that use this template. If the certificate request includes conflicting values for the same properties, they will be overwritten by the values defined here. If the issuing CaPool's IssuancePolicy defines conflicting baseline_values for the same properties, the certificate issuance request will fail. (id: X509Parameters)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this CertificateTemplate was updated.</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-certificate_templates_id"><code>certificate_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns a CertificateTemplate.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists CertificateTemplates.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-certificate_template_id"><code>certificate_template_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Create a new CertificateTemplate in a given Project and Location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-certificate_templates_id"><code>certificate_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Update a CertificateTemplate.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-certificate_templates_id"><code>certificate_templates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>DeleteCertificateTemplate deletes a CertificateTemplate.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-certificate_templates_id">
    <td><CopyableCode code="certificate_templates_id" /></td>
    <td><code>string</code></td>
    <td> (wire: certificateTemplatesId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-certificate_template_id">
    <td><CopyableCode code="certificate_template_id" /></td>
    <td><code>string</code></td>
    <td> (wire: certificateTemplateId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Returns a CertificateTemplate.

```sql
SELECT
name,
createTime,
description,
identityConstraints,
labels,
maximumLifetime,
passthroughExtensions,
predefinedValues,
updateTime
FROM google.privateca.certificate_templates
WHERE locations_id = '{{ locations_id }}' -- required
AND certificate_templates_id = '{{ certificate_templates_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists CertificateTemplates.

```sql
SELECT
name,
createTime,
description,
identityConstraints,
labels,
maximumLifetime,
passthroughExtensions,
predefinedValues,
updateTime
FROM google.privateca.certificate_templates
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Create a new CertificateTemplate in a given Project and Location.

```sql
INSERT INTO google.privateca.certificate_templates (
data__description,
data__identityConstraints,
data__labels,
data__maximumLifetime,
data__name,
data__passthroughExtensions,
data__predefinedValues,
locations_id,
projectsId,
certificate_template_id,
request_id
)
SELECT 
'{{ description }}',
'{{ identityConstraints }}',
'{{ labels }}',
'{{ maximumLifetime }}',
'{{ name }}',
'{{ passthroughExtensions }}',
'{{ predefinedValues }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ certificate_template_id }}',
'{{ request_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: certificate_templates
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the certificate_templates resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the certificate_templates resource.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. A human-readable description of scenarios this template is intended for.
    - name: identityConstraints
      description: |
        Optional. Describes constraints on identities that may be appear in Certificates issued using this template. If this is omitted, then this template will not add restrictions on a certificate's identity.
      value:
        allowSubjectAltNamesPassthrough: {{ allowSubjectAltNamesPassthrough }}
        allowSubjectPassthrough: {{ allowSubjectPassthrough }}
        celExpression:
          description: "{{ description }}"
          expression: "{{ expression }}"
          location: "{{ location }}"
          title: "{{ title }}"
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Labels with user-defined metadata.
    - name: maximumLifetime
      value: "{{ maximumLifetime }}"
      description: |
        Optional. The maximum lifetime allowed for issued Certificates that use this template. If the issuing CaPool resource's IssuancePolicy specifies a maximum_lifetime the minimum of the two durations will be the maximum lifetime for issued Certificates. Note that if the issuing CertificateAuthority expires before a Certificate's requested maximum_lifetime, the effective lifetime will be explicitly truncated to match it.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name for this CertificateTemplate in the format \`projects/*/locations/*/certificateTemplates/*\`.
    - name: passthroughExtensions
      description: |
        Optional. Describes the set of X.509 extensions that may appear in a Certificate issued using this CertificateTemplate. If a certificate request sets extensions that don't appear in the passthrough_extensions, those extensions will be dropped. If the issuing CaPool's IssuancePolicy defines baseline_values that don't appear here, the certificate issuance request will fail. If this is omitted, then this template will not add restrictions on a certificate's X.509 extensions. These constraints do not apply to X.509 extensions set in this CertificateTemplate's predefined_values.
      value:
        additionalExtensions:
          - objectIdPath: "{{ objectIdPath }}"
        knownExtensions:
          - "{{ knownExtensions }}"
    - name: predefinedValues
      description: |
        Optional. A set of X.509 values that will be applied to all issued certificates that use this template. If the certificate request includes conflicting values for the same properties, they will be overwritten by the values defined here. If the issuing CaPool's IssuancePolicy defines conflicting baseline_values for the same properties, the certificate issuance request will fail.
      value:
        additionalExtensions:
          - critical: {{ critical }}
            objectId:
              objectIdPath:
                - {{ objectIdPath }}
            value: "{{ value }}"
        aiaOcspServers:
          - "{{ aiaOcspServers }}"
        caOptions:
          isCa: {{ isCa }}
          maxIssuerPathLength: {{ maxIssuerPathLength }}
        keyUsage:
          baseKeyUsage:
            certSign: {{ certSign }}
            contentCommitment: {{ contentCommitment }}
            crlSign: {{ crlSign }}
            dataEncipherment: {{ dataEncipherment }}
            decipherOnly: {{ decipherOnly }}
            digitalSignature: {{ digitalSignature }}
            encipherOnly: {{ encipherOnly }}
            keyAgreement: {{ keyAgreement }}
            keyEncipherment: {{ keyEncipherment }}
          extendedKeyUsage:
            clientAuth: {{ clientAuth }}
            codeSigning: {{ codeSigning }}
            emailProtection: {{ emailProtection }}
            ocspSigning: {{ ocspSigning }}
            serverAuth: {{ serverAuth }}
            timeStamping: {{ timeStamping }}
          unknownExtendedKeyUsages:
            - objectIdPath: "{{ objectIdPath }}"
        nameConstraints:
          critical: {{ critical }}
          excludedDnsNames:
            - "{{ excludedDnsNames }}"
          excludedEmailAddresses:
            - "{{ excludedEmailAddresses }}"
          excludedIpRanges:
            - "{{ excludedIpRanges }}"
          excludedUris:
            - "{{ excludedUris }}"
          permittedDnsNames:
            - "{{ permittedDnsNames }}"
          permittedEmailAddresses:
            - "{{ permittedEmailAddresses }}"
          permittedIpRanges:
            - "{{ permittedIpRanges }}"
          permittedUris:
            - "{{ permittedUris }}"
        policyIds:
          - objectIdPath: "{{ objectIdPath }}"
    - name: certificate_template_id
      value: "{{ certificate_template_id }}"
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Update a CertificateTemplate.

```sql
UPDATE google.privateca.certificate_templates
SET 
data__description = '{{ description }}',
data__identityConstraints = '{{ identityConstraints }}',
data__labels = '{{ labels }}',
data__maximumLifetime = '{{ maximumLifetime }}',
data__name = '{{ name }}',
data__passthroughExtensions = '{{ passthroughExtensions }}',
data__predefinedValues = '{{ predefinedValues }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND certificate_templates_id = '{{ certificate_templates_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id}}'
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

DeleteCertificateTemplate deletes a CertificateTemplate.

```sql
DELETE FROM google.privateca.certificate_templates
WHERE locations_id = '{{ locations_id }}' --required
AND certificate_templates_id = '{{ certificate_templates_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
