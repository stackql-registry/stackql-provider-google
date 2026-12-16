--- 
title: certificates
hide_title: false
hide_table_of_contents: false
keywords:
  - certificates
  - privateca
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the certificates resource in the google privateca service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>certificates</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="certificates" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.privateca.certificates" /></td></tr>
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
    <td>Identifier. The resource name for this Certificate in the format `projects/*/locations/*/caPools/*/certificates/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="certificateDescription" /></td>
    <td><code>object</code></td>
    <td>Output only. A structured description of the issued X.509 certificate. (id: CertificateDescription)</td>
</tr>
<tr>
    <td><CopyableCode code="certificateTemplate" /></td>
    <td><code>string</code></td>
    <td>Immutable. The resource name for a CertificateTemplate used to issue this certificate, in the format `projects/*/locations/*/certificateTemplates/*`. If this is specified, the caller must have the necessary permission to use this template. If this is omitted, no template will be used. This template must be in the same location as the Certificate.</td>
</tr>
<tr>
    <td><CopyableCode code="config" /></td>
    <td><code>object</code></td>
    <td>Immutable. A description of the certificate and key that does not require X.509 or ASN.1. (id: CertificateConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this Certificate was created.</td>
</tr>
<tr>
    <td><CopyableCode code="issuerCertificateAuthority" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the issuing CertificateAuthority in the format `projects/*/locations/*/caPools/*/certificateAuthorities/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels with user-defined metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="lifetime" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Required. Immutable. The desired lifetime of a certificate. Used to create the "not_before_time" and "not_after_time" fields inside an X.509 certificate. Note that the lifetime may be truncated if it would extend past the life of any certificate authority in the issuing chain.</td>
</tr>
<tr>
    <td><CopyableCode code="pemCertificate" /></td>
    <td><code>string</code></td>
    <td>Output only. The pem-encoded, signed X.509 certificate.</td>
</tr>
<tr>
    <td><CopyableCode code="pemCertificateChain" /></td>
    <td><code>array</code></td>
    <td>Output only. The chain that may be used to verify the X.509 certificate. Expected to be in issuer-to-root order according to RFC 5246.</td>
</tr>
<tr>
    <td><CopyableCode code="pemCsr" /></td>
    <td><code>string</code></td>
    <td>Immutable. A pem-encoded X.509 certificate signing request (CSR).</td>
</tr>
<tr>
    <td><CopyableCode code="requestedNotBeforeTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. The requested not_before_time of this Certificate. This field may only be set if the CaPool.IssuancePolicy.allow_requester_specified_not_before_time field is set to true for the issuing CaPool. If this field is specified, the certificate will be issued with this 'not_before_time'. If this is not specified, the 'not_before_time' will be set to the issuance time or issuance time minus backdate_duration depending on the CaPool configuration.</td>
</tr>
<tr>
    <td><CopyableCode code="revocationDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Details regarding the revocation of this Certificate. This Certificate is considered revoked if and only if this field is present. (id: RevocationDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="subjectMode" /></td>
    <td><code>string</code></td>
    <td>Immutable. Specifies how the Certificate's identity fields are to be decided. If this is omitted, the `DEFAULT` subject mode will be used. (SUBJECT_REQUEST_MODE_UNSPECIFIED, DEFAULT, RDN_SEQUENCE, REFLECTED_SPIFFE)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this Certificate was updated.</td>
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
    <td>Identifier. The resource name for this Certificate in the format `projects/*/locations/*/caPools/*/certificates/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="certificateDescription" /></td>
    <td><code>object</code></td>
    <td>Output only. A structured description of the issued X.509 certificate. (id: CertificateDescription)</td>
</tr>
<tr>
    <td><CopyableCode code="certificateTemplate" /></td>
    <td><code>string</code></td>
    <td>Immutable. The resource name for a CertificateTemplate used to issue this certificate, in the format `projects/*/locations/*/certificateTemplates/*`. If this is specified, the caller must have the necessary permission to use this template. If this is omitted, no template will be used. This template must be in the same location as the Certificate.</td>
</tr>
<tr>
    <td><CopyableCode code="config" /></td>
    <td><code>object</code></td>
    <td>Immutable. A description of the certificate and key that does not require X.509 or ASN.1. (id: CertificateConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this Certificate was created.</td>
</tr>
<tr>
    <td><CopyableCode code="issuerCertificateAuthority" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the issuing CertificateAuthority in the format `projects/*/locations/*/caPools/*/certificateAuthorities/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels with user-defined metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="lifetime" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Required. Immutable. The desired lifetime of a certificate. Used to create the "not_before_time" and "not_after_time" fields inside an X.509 certificate. Note that the lifetime may be truncated if it would extend past the life of any certificate authority in the issuing chain.</td>
</tr>
<tr>
    <td><CopyableCode code="pemCertificate" /></td>
    <td><code>string</code></td>
    <td>Output only. The pem-encoded, signed X.509 certificate.</td>
</tr>
<tr>
    <td><CopyableCode code="pemCertificateChain" /></td>
    <td><code>array</code></td>
    <td>Output only. The chain that may be used to verify the X.509 certificate. Expected to be in issuer-to-root order according to RFC 5246.</td>
</tr>
<tr>
    <td><CopyableCode code="pemCsr" /></td>
    <td><code>string</code></td>
    <td>Immutable. A pem-encoded X.509 certificate signing request (CSR).</td>
</tr>
<tr>
    <td><CopyableCode code="requestedNotBeforeTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Optional. The requested not_before_time of this Certificate. This field may only be set if the CaPool.IssuancePolicy.allow_requester_specified_not_before_time field is set to true for the issuing CaPool. If this field is specified, the certificate will be issued with this 'not_before_time'. If this is not specified, the 'not_before_time' will be set to the issuance time or issuance time minus backdate_duration depending on the CaPool configuration.</td>
</tr>
<tr>
    <td><CopyableCode code="revocationDetails" /></td>
    <td><code>object</code></td>
    <td>Output only. Details regarding the revocation of this Certificate. This Certificate is considered revoked if and only if this field is present. (id: RevocationDetails)</td>
</tr>
<tr>
    <td><CopyableCode code="subjectMode" /></td>
    <td><code>string</code></td>
    <td>Immutable. Specifies how the Certificate's identity fields are to be decided. If this is omitted, the `DEFAULT` subject mode will be used. (SUBJECT_REQUEST_MODE_UNSPECIFIED, DEFAULT, RDN_SEQUENCE, REFLECTED_SPIFFE)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this Certificate was updated.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-ca_pools_id"><code>ca_pools_id</code></a>, <a href="#parameter-certificates_id"><code>certificates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns a Certificate.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-ca_pools_id"><code>ca_pools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists Certificates.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-ca_pools_id"><code>ca_pools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-certificate_id"><code>certificate_id</code></a>, <a href="#parameter-issuing_certificate_authority_id"><code>issuing_certificate_authority_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Create a new Certificate in a given Project, Location from a particular CaPool.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-ca_pools_id"><code>ca_pools_id</code></a>, <a href="#parameter-certificates_id"><code>certificates_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Update a Certificate. Currently, the only field you can update is the labels field.</td>
</tr>
<tr>
    <td><a href="#revoke"><CopyableCode code="revoke" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-caPoolsId"><code>caPoolsId</code></a>, <a href="#parameter-certificatesId"><code>certificatesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Revoke a Certificate.</td>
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
<tr id="parameter-caPoolsId">
    <td><CopyableCode code="caPoolsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-ca_pools_id">
    <td><CopyableCode code="ca_pools_id" /></td>
    <td><code>string</code></td>
    <td> (wire: caPoolsId)</td>
</tr>
<tr id="parameter-certificatesId">
    <td><CopyableCode code="certificatesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-certificates_id">
    <td><CopyableCode code="certificates_id" /></td>
    <td><code>string</code></td>
    <td> (wire: certificatesId)</td>
</tr>
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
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
<tr id="parameter-certificate_id">
    <td><CopyableCode code="certificate_id" /></td>
    <td><code>string</code></td>
    <td> (wire: certificateId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-issuing_certificate_authority_id">
    <td><CopyableCode code="issuing_certificate_authority_id" /></td>
    <td><code>string</code></td>
    <td> (wire: issuingCertificateAuthorityId)</td>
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
<tr id="parameter-validate_only">
    <td><CopyableCode code="validate_only" /></td>
    <td><code>boolean</code></td>
    <td> (wire: validateOnly)</td>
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

Returns a Certificate.

```sql
SELECT
name,
certificateDescription,
certificateTemplate,
config,
createTime,
issuerCertificateAuthority,
labels,
lifetime,
pemCertificate,
pemCertificateChain,
pemCsr,
requestedNotBeforeTime,
revocationDetails,
subjectMode,
updateTime
FROM google.privateca.certificates
WHERE locations_id = '{{ locations_id }}' -- required
AND ca_pools_id = '{{ ca_pools_id }}' -- required
AND certificates_id = '{{ certificates_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists Certificates.

```sql
SELECT
name,
certificateDescription,
certificateTemplate,
config,
createTime,
issuerCertificateAuthority,
labels,
lifetime,
pemCertificate,
pemCertificateChain,
pemCsr,
requestedNotBeforeTime,
revocationDetails,
subjectMode,
updateTime
FROM google.privateca.certificates
WHERE locations_id = '{{ locations_id }}' -- required
AND ca_pools_id = '{{ ca_pools_id }}' -- required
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

Create a new Certificate in a given Project, Location from a particular CaPool.

```sql
INSERT INTO google.privateca.certificates (
data__certificateTemplate,
data__config,
data__labels,
data__lifetime,
data__name,
data__pemCsr,
data__requestedNotBeforeTime,
data__subjectMode,
locations_id,
ca_pools_id,
projectsId,
certificate_id,
issuing_certificate_authority_id,
request_id,
validate_only
)
SELECT 
'{{ certificateTemplate }}',
'{{ config }}',
'{{ labels }}',
'{{ lifetime }}',
'{{ name }}',
'{{ pemCsr }}',
'{{ requestedNotBeforeTime }}',
'{{ subjectMode }}',
'{{ locations_id }}',
'{{ ca_pools_id }}',
'{{ projectsId }}',
'{{ certificate_id }}',
'{{ issuing_certificate_authority_id }}',
'{{ request_id }}',
'{{ validate_only }}'
RETURNING
name,
certificateDescription,
certificateTemplate,
config,
createTime,
issuerCertificateAuthority,
labels,
lifetime,
pemCertificate,
pemCertificateChain,
pemCsr,
requestedNotBeforeTime,
revocationDetails,
subjectMode,
updateTime
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: certificates
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the certificates resource.
    - name: ca_pools_id
      value: "{{ ca_pools_id }}"
      description: Required parameter for the certificates resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the certificates resource.
    - name: certificateTemplate
      value: "{{ certificateTemplate }}"
      description: |
        Immutable. The resource name for a CertificateTemplate used to issue this certificate, in the format \`projects/*/locations/*/certificateTemplates/*\`. If this is specified, the caller must have the necessary permission to use this template. If this is omitted, no template will be used. This template must be in the same location as the Certificate.
    - name: config
      description: |
        Immutable. A description of the certificate and key that does not require X.509 or ASN.1.
      value:
        publicKey:
          format: "{{ format }}"
          key: "{{ key }}"
        subjectConfig:
          subject:
            commonName: "{{ commonName }}"
            countryCode: "{{ countryCode }}"
            locality: "{{ locality }}"
            organization: "{{ organization }}"
            organizationalUnit: "{{ organizationalUnit }}"
            postalCode: "{{ postalCode }}"
            province: "{{ province }}"
            rdnSequence:
              - attributes: "{{ attributes }}"
            streetAddress: "{{ streetAddress }}"
          subjectAltName:
            customSans:
              - critical: {{ critical }}
                objectId:
                  objectIdPath: "{{ objectIdPath }}"
                value: "{{ value }}"
            dnsNames:
              - "{{ dnsNames }}"
            emailAddresses:
              - "{{ emailAddresses }}"
            ipAddresses:
              - "{{ ipAddresses }}"
            uris:
              - "{{ uris }}"
        subjectKeyId:
          keyId: "{{ keyId }}"
        x509Config:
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
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Labels with user-defined metadata.
    - name: lifetime
      value: "{{ lifetime }}"
      description: |
        Required. Immutable. The desired lifetime of a certificate. Used to create the "not_before_time" and "not_after_time" fields inside an X.509 certificate. Note that the lifetime may be truncated if it would extend past the life of any certificate authority in the issuing chain.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name for this Certificate in the format \`projects/*/locations/*/caPools/*/certificates/*\`.
    - name: pemCsr
      value: "{{ pemCsr }}"
      description: |
        Immutable. A pem-encoded X.509 certificate signing request (CSR).
    - name: requestedNotBeforeTime
      value: "{{ requestedNotBeforeTime }}"
      description: |
        Optional. The requested not_before_time of this Certificate. This field may only be set if the CaPool.IssuancePolicy.allow_requester_specified_not_before_time field is set to true for the issuing CaPool. If this field is specified, the certificate will be issued with this 'not_before_time'. If this is not specified, the 'not_before_time' will be set to the issuance time or issuance time minus backdate_duration depending on the CaPool configuration.
    - name: subjectMode
      value: "{{ subjectMode }}"
      description: |
        Immutable. Specifies how the Certificate's identity fields are to be decided. If this is omitted, the \`DEFAULT\` subject mode will be used.
      valid_values: ['SUBJECT_REQUEST_MODE_UNSPECIFIED', 'DEFAULT', 'RDN_SEQUENCE', 'REFLECTED_SPIFFE']
    - name: certificate_id
      value: "{{ certificate_id }}"
    - name: issuing_certificate_authority_id
      value: "{{ issuing_certificate_authority_id }}"
    - name: request_id
      value: "{{ request_id }}"
    - name: validate_only
      value: {{ validate_only }}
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

Update a Certificate. Currently, the only field you can update is the labels field.

```sql
UPDATE google.privateca.certificates
SET 
data__certificateTemplate = '{{ certificateTemplate }}',
data__config = '{{ config }}',
data__labels = '{{ labels }}',
data__lifetime = '{{ lifetime }}',
data__name = '{{ name }}',
data__pemCsr = '{{ pemCsr }}',
data__requestedNotBeforeTime = '{{ requestedNotBeforeTime }}',
data__subjectMode = '{{ subjectMode }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND ca_pools_id = '{{ ca_pools_id }}' --required
AND certificates_id = '{{ certificates_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id}}'
AND update_mask = '{{ update_mask}}'
RETURNING
name,
certificateDescription,
certificateTemplate,
config,
createTime,
issuerCertificateAuthority,
labels,
lifetime,
pemCertificate,
pemCertificateChain,
pemCsr,
requestedNotBeforeTime,
revocationDetails,
subjectMode,
updateTime;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="revoke"
    values={[
        { label: 'revoke', value: 'revoke' }
    ]}
>
<TabItem value="revoke">

Revoke a Certificate.

```sql
EXEC google.privateca.certificates.revoke 
@locationsId='{{ locationsId }}' --required, 
@caPoolsId='{{ caPoolsId }}' --required, 
@certificatesId='{{ certificatesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"reason": "{{ reason }}", 
"requestId": "{{ requestId }}"
}'
;
```
</TabItem>
</Tabs>
