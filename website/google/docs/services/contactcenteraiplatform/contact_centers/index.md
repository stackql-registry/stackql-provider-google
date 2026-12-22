--- 
title: contact_centers
hide_title: false
hide_table_of_contents: false
keywords:
  - contact_centers
  - contactcenteraiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the contact_centers resource in the google contactcenteraiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>contact_centers</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="contact_centers" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.contactcenteraiplatform.contact_centers" /></td></tr>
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
    <td>name of resource</td>
</tr>
<tr>
    <td><CopyableCode code="adminUser" /></td>
    <td><code>object</code></td>
    <td>Optional. Info about the first admin user, such as given name and family name. (id: AdminUser)</td>
</tr>
<tr>
    <td><CopyableCode code="advancedReportingEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether the advanced reporting feature is enabled.</td>
</tr>
<tr>
    <td><CopyableCode code="ccaipManagedUsers" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether to enable users to be created in the CCAIP-instance concurrently to having users in Cloud identity</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. [Output only] Create time stamp</td>
</tr>
<tr>
    <td><CopyableCode code="critical" /></td>
    <td><code>object</code></td>
    <td>Optional. Critical release channel. (id: Critical)</td>
</tr>
<tr>
    <td><CopyableCode code="customerDomainPrefix" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. At least 2 and max 16 char long, must conform to [RFC 1035](https://www.ietf.org/rfc/rfc1035.txt).</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp in UTC of when this resource was soft-deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. A user friendly name for the ContactCenter.</td>
</tr>
<tr>
    <td><CopyableCode code="early" /></td>
    <td><code>object</code></td>
    <td>Optional. Early release channel. (id: Early)</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp in UTC of when this resource is considered expired.</td>
</tr>
<tr>
    <td><CopyableCode code="featureConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Feature configuration to populate the feature flags. (id: FeatureConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="instanceConfig" /></td>
    <td><code>object</code></td>
    <td>The configuration of this instance, it is currently immutable once created. (id: InstanceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKey" /></td>
    <td><code>string</code></td>
    <td>Immutable. The KMS key name to encrypt the user input (`ContactCenter`).</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="normal" /></td>
    <td><code>object</code></td>
    <td>Optional. Normal release channel. (id: Normal)</td>
</tr>
<tr>
    <td><CopyableCode code="privateAccess" /></td>
    <td><code>object</code></td>
    <td>Optional. VPC-SC related networking configuration. (id: PrivateAccess)</td>
</tr>
<tr>
    <td><CopyableCode code="privateComponents" /></td>
    <td><code>array</code></td>
    <td>Output only. TODO(b/283407860) Deprecate this field.</td>
</tr>
<tr>
    <td><CopyableCode code="purgeTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp in UTC of when this resource is going to be hard-deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="releaseVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. UJET release version, unique for each new release.</td>
</tr>
<tr>
    <td><CopyableCode code="samlParams" /></td>
    <td><code>object</code></td>
    <td>Optional. Params that sets up Google as IdP. (id: SAMLParams)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of this contact center. (STATE_UNSPECIFIED, STATE_DEPLOYING, STATE_DEPLOYED, STATE_TERMINATING, STATE_FAILED, STATE_TERMINATING_FAILED, STATE_TERMINATED, STATE_IN_GRACE_PERIOD, STATE_FAILING_OVER, STATE_DEGRADED, STATE_REPAIRING, STATE_EXPIRING)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. [Output only] Update time stamp</td>
</tr>
<tr>
    <td><CopyableCode code="uris" /></td>
    <td><code>object</code></td>
    <td>Output only. URIs to access the deployed ContactCenters. (id: URIs)</td>
</tr>
<tr>
    <td><CopyableCode code="userEmail" /></td>
    <td><code>string</code></td>
    <td>Optional. Email address of the first admin user.</td>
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
    <td>name of resource</td>
</tr>
<tr>
    <td><CopyableCode code="adminUser" /></td>
    <td><code>object</code></td>
    <td>Optional. Info about the first admin user, such as given name and family name. (id: AdminUser)</td>
</tr>
<tr>
    <td><CopyableCode code="advancedReportingEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether the advanced reporting feature is enabled.</td>
</tr>
<tr>
    <td><CopyableCode code="ccaipManagedUsers" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Whether to enable users to be created in the CCAIP-instance concurrently to having users in Cloud identity</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. [Output only] Create time stamp</td>
</tr>
<tr>
    <td><CopyableCode code="critical" /></td>
    <td><code>object</code></td>
    <td>Optional. Critical release channel. (id: Critical)</td>
</tr>
<tr>
    <td><CopyableCode code="customerDomainPrefix" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. At least 2 and max 16 char long, must conform to [RFC 1035](https://www.ietf.org/rfc/rfc1035.txt).</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp in UTC of when this resource was soft-deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. A user friendly name for the ContactCenter.</td>
</tr>
<tr>
    <td><CopyableCode code="early" /></td>
    <td><code>object</code></td>
    <td>Optional. Early release channel. (id: Early)</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp in UTC of when this resource is considered expired.</td>
</tr>
<tr>
    <td><CopyableCode code="featureConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Feature configuration to populate the feature flags. (id: FeatureConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="instanceConfig" /></td>
    <td><code>object</code></td>
    <td>The configuration of this instance, it is currently immutable once created. (id: InstanceConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKey" /></td>
    <td><code>string</code></td>
    <td>Immutable. The KMS key name to encrypt the user input (`ContactCenter`).</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels as key value pairs</td>
</tr>
<tr>
    <td><CopyableCode code="normal" /></td>
    <td><code>object</code></td>
    <td>Optional. Normal release channel. (id: Normal)</td>
</tr>
<tr>
    <td><CopyableCode code="privateAccess" /></td>
    <td><code>object</code></td>
    <td>Optional. VPC-SC related networking configuration. (id: PrivateAccess)</td>
</tr>
<tr>
    <td><CopyableCode code="privateComponents" /></td>
    <td><code>array</code></td>
    <td>Output only. TODO(b/283407860) Deprecate this field.</td>
</tr>
<tr>
    <td><CopyableCode code="purgeTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp in UTC of when this resource is going to be hard-deleted.</td>
</tr>
<tr>
    <td><CopyableCode code="releaseVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. UJET release version, unique for each new release.</td>
</tr>
<tr>
    <td><CopyableCode code="samlParams" /></td>
    <td><code>object</code></td>
    <td>Optional. Params that sets up Google as IdP. (id: SAMLParams)</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of this contact center. (STATE_UNSPECIFIED, STATE_DEPLOYING, STATE_DEPLOYED, STATE_TERMINATING, STATE_FAILED, STATE_TERMINATING_FAILED, STATE_TERMINATED, STATE_IN_GRACE_PERIOD, STATE_FAILING_OVER, STATE_DEGRADED, STATE_REPAIRING, STATE_EXPIRING)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. [Output only] Update time stamp</td>
</tr>
<tr>
    <td><CopyableCode code="uris" /></td>
    <td><code>object</code></td>
    <td>Output only. URIs to access the deployed ContactCenters. (id: URIs)</td>
</tr>
<tr>
    <td><CopyableCode code="userEmail" /></td>
    <td><code>string</code></td>
    <td>Optional. Email address of the first admin user.</td>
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
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-contact_centers_id"><code>contact_centers_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single ContactCenter.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists ContactCenters in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-contact_center_id"><code>contact_center_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a new ContactCenter in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-contact_centers_id"><code>contact_centers_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single ContactCenter.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-contact_centers_id"><code>contact_centers_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes a single ContactCenter.</td>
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
<tr id="parameter-contact_centers_id">
    <td><CopyableCode code="contact_centers_id" /></td>
    <td><code>string</code></td>
    <td> (wire: contactCentersId)</td>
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
<tr id="parameter-contact_center_id">
    <td><CopyableCode code="contact_center_id" /></td>
    <td><code>string</code></td>
    <td> (wire: contactCenterId)</td>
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

Gets details of a single ContactCenter.

```sql
SELECT
name,
adminUser,
advancedReportingEnabled,
ccaipManagedUsers,
createTime,
critical,
customerDomainPrefix,
deleteTime,
displayName,
early,
expireTime,
featureConfig,
instanceConfig,
kmsKey,
labels,
normal,
privateAccess,
privateComponents,
purgeTime,
releaseVersion,
samlParams,
state,
updateTime,
uris,
userEmail
FROM google.contactcenteraiplatform.contact_centers
WHERE locations_id = '{{ locations_id }}' -- required
AND contact_centers_id = '{{ contact_centers_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists ContactCenters in a given project and location.

```sql
SELECT
name,
adminUser,
advancedReportingEnabled,
ccaipManagedUsers,
createTime,
critical,
customerDomainPrefix,
deleteTime,
displayName,
early,
expireTime,
featureConfig,
instanceConfig,
kmsKey,
labels,
normal,
privateAccess,
privateComponents,
purgeTime,
releaseVersion,
samlParams,
state,
updateTime,
uris,
userEmail
FROM google.contactcenteraiplatform.contact_centers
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

Creates a new ContactCenter in a given project and location.

```sql
INSERT INTO google.contactcenteraiplatform.contact_centers (
data__adminUser,
data__advancedReportingEnabled,
data__ccaipManagedUsers,
data__critical,
data__customerDomainPrefix,
data__displayName,
data__early,
data__featureConfig,
data__instanceConfig,
data__kmsKey,
data__labels,
data__name,
data__normal,
data__privateAccess,
data__samlParams,
data__userEmail,
locations_id,
projectsId,
contact_center_id,
request_id
)
SELECT 
'{{ adminUser }}',
{{ advancedReportingEnabled }},
{{ ccaipManagedUsers }},
'{{ critical }}',
'{{ customerDomainPrefix }}',
'{{ displayName }}',
'{{ early }}',
'{{ featureConfig }}',
'{{ instanceConfig }}',
'{{ kmsKey }}',
'{{ labels }}',
'{{ name }}',
'{{ normal }}',
'{{ privateAccess }}',
'{{ samlParams }}',
'{{ userEmail }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ contact_center_id }}',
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
- name: contact_centers
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the contact_centers resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the contact_centers resource.
    - name: adminUser
      description: |
        Optional. Info about the first admin user, such as given name and family name.
      value:
        familyName: "{{ familyName }}"
        givenName: "{{ givenName }}"
    - name: advancedReportingEnabled
      value: {{ advancedReportingEnabled }}
      description: |
        Optional. Whether the advanced reporting feature is enabled.
    - name: ccaipManagedUsers
      value: {{ ccaipManagedUsers }}
      description: |
        Optional. Whether to enable users to be created in the CCAIP-instance concurrently to having users in Cloud identity
    - name: critical
      description: |
        Optional. Critical release channel.
      value:
        peakHours:
          - days: "{{ days }}"
            duration: "{{ duration }}"
            endTime:
              hours: {{ hours }}
              minutes: {{ minutes }}
              nanos: {{ nanos }}
              seconds: {{ seconds }}
            startTime:
              hours: {{ hours }}
              minutes: {{ minutes }}
              nanos: {{ nanos }}
              seconds: {{ seconds }}
    - name: customerDomainPrefix
      value: "{{ customerDomainPrefix }}"
      description: |
        Required. Immutable. At least 2 and max 16 char long, must conform to [RFC 1035](https://www.ietf.org/rfc/rfc1035.txt).
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Required. A user friendly name for the ContactCenter.
    - name: early
      value: "{{ early }}"
      description: |
        Optional. Early release channel.
    - name: featureConfig
      description: |
        Optional. Feature configuration to populate the feature flags.
      value:
        agentDesktopEnabled: {{ agentDesktopEnabled }}
    - name: instanceConfig
      description: |
        The configuration of this instance, it is currently immutable once created.
      value:
        instanceSize: "{{ instanceSize }}"
    - name: kmsKey
      value: "{{ kmsKey }}"
      description: |
        Immutable. The KMS key name to encrypt the user input (\`ContactCenter\`).
    - name: labels
      value: "{{ labels }}"
      description: |
        Labels as key value pairs
    - name: name
      value: "{{ name }}"
      description: |
        name of resource
    - name: normal
      value: "{{ normal }}"
      description: |
        Optional. Normal release channel.
    - name: privateAccess
      description: |
        Optional. VPC-SC related networking configuration.
      value:
        egressSettings:
          - name: "{{ name }}"
            serviceAttachmentNames: "{{ serviceAttachmentNames }}"
        ingressSettings:
          - name: "{{ name }}"
            serviceAttachmentNames: "{{ serviceAttachmentNames }}"
        pscSetting:
          allowedConsumerProjectIds:
            - "{{ allowedConsumerProjectIds }}"
          producerProjectIds:
            - "{{ producerProjectIds }}"
    - name: samlParams
      description: |
        Optional. Params that sets up Google as IdP.
      value:
        authenticationContexts:
          - "{{ authenticationContexts }}"
        certificate: "{{ certificate }}"
        emailMapping: "{{ emailMapping }}"
        entityId: "{{ entityId }}"
        ssoUri: "{{ ssoUri }}"
        userEmail: "{{ userEmail }}"
    - name: userEmail
      value: "{{ userEmail }}"
      description: |
        Optional. Email address of the first admin user.
    - name: contact_center_id
      value: "{{ contact_center_id }}"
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

Updates the parameters of a single ContactCenter.

```sql
UPDATE google.contactcenteraiplatform.contact_centers
SET 
data__adminUser = '{{ adminUser }}',
data__advancedReportingEnabled = {{ advancedReportingEnabled }},
data__ccaipManagedUsers = {{ ccaipManagedUsers }},
data__critical = '{{ critical }}',
data__customerDomainPrefix = '{{ customerDomainPrefix }}',
data__displayName = '{{ displayName }}',
data__early = '{{ early }}',
data__featureConfig = '{{ featureConfig }}',
data__instanceConfig = '{{ instanceConfig }}',
data__kmsKey = '{{ kmsKey }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__normal = '{{ normal }}',
data__privateAccess = '{{ privateAccess }}',
data__samlParams = '{{ samlParams }}',
data__userEmail = '{{ userEmail }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND contact_centers_id = '{{ contact_centers_id }}' --required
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

Deletes a single ContactCenter.

```sql
DELETE FROM google.contactcenteraiplatform.contact_centers
WHERE locations_id = '{{ locations_id }}' --required
AND contact_centers_id = '{{ contact_centers_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
