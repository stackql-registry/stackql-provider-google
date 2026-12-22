--- 
title: security_profiles
hide_title: false
hide_table_of_contents: false
keywords:
  - security_profiles
  - networksecurity
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the security_profiles resource in the google networksecurity service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>security_profiles</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="security_profiles" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.networksecurity.security_profiles" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_locations_security_profiles_get"
    values={[
        { label: 'organizations_locations_security_profiles_get', value: 'organizations_locations_security_profiles_get' },
        { label: 'projects_locations_security_profiles_get', value: 'projects_locations_security_profiles_get' },
        { label: 'organizations_locations_security_profiles_list', value: 'organizations_locations_security_profiles_list' },
        { label: 'projects_locations_security_profiles_list', value: 'projects_locations_security_profiles_list' }
    ]}
>
<TabItem value="organizations_locations_security_profiles_get">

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
    <td>Immutable. Identifier. Name of the `SecurityProfile` resource. Format: `organizations/&#123;organization&#125;/locations/&#123;location&#125;/securityProfiles/&#123;security_profile&#125;` or `projects/&#123;project&#125;/locations/&#123;location&#125;/securityProfiles/&#123;security_profile&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Resource creation timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="customInterceptProfile" /></td>
    <td><code>object</code></td>
    <td>The custom network security in-band integration configuration for the `SecurityProfile`. (id: CustomInterceptProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="customMirroringProfile" /></td>
    <td><code>object</code></td>
    <td>The custom network security out-of-band integration configuration for the `SecurityProfile`. (id: CustomMirroringProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. An optional description of the profile. The maximum length is 512 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key-value pairs.</td>
</tr>
<tr>
    <td><CopyableCode code="threatPreventionProfile" /></td>
    <td><code>object</code></td>
    <td>The threat prevention configuration for the `SecurityProfile`. (id: ThreatPreventionProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Immutable. The single `ProfileType` that the `SecurityProfile` resource configures. (PROFILE_TYPE_UNSPECIFIED, THREAT_PREVENTION, CUSTOM_MIRRORING, CUSTOM_INTERCEPT, URL_FILTERING, WILDFIRE_ANALYSIS)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Last resource update timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="urlFilteringProfile" /></td>
    <td><code>object</code></td>
    <td>The URL filtering configuration for the `SecurityProfile`. (id: UrlFilteringProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="wildfireAnalysisProfile" /></td>
    <td><code>object</code></td>
    <td>The Advanced malware sandbox analysis configuration for the `SecurityProfile`. (id: WildfireAnalysisProfile)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_security_profiles_get">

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
    <td>Immutable. Identifier. Name of the `SecurityProfile` resource. Format: `organizations/&#123;organization&#125;/locations/&#123;location&#125;/securityProfiles/&#123;security_profile&#125;` or `projects/&#123;project&#125;/locations/&#123;location&#125;/securityProfiles/&#123;security_profile&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Resource creation timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="customInterceptProfile" /></td>
    <td><code>object</code></td>
    <td>The custom network security in-band integration configuration for the `SecurityProfile`. (id: CustomInterceptProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="customMirroringProfile" /></td>
    <td><code>object</code></td>
    <td>The custom network security out-of-band integration configuration for the `SecurityProfile`. (id: CustomMirroringProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. An optional description of the profile. The maximum length is 512 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key-value pairs.</td>
</tr>
<tr>
    <td><CopyableCode code="threatPreventionProfile" /></td>
    <td><code>object</code></td>
    <td>The threat prevention configuration for the `SecurityProfile`. (id: ThreatPreventionProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Immutable. The single `ProfileType` that the `SecurityProfile` resource configures. (PROFILE_TYPE_UNSPECIFIED, THREAT_PREVENTION, CUSTOM_MIRRORING, CUSTOM_INTERCEPT, URL_FILTERING, WILDFIRE_ANALYSIS)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Last resource update timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="urlFilteringProfile" /></td>
    <td><code>object</code></td>
    <td>The URL filtering configuration for the `SecurityProfile`. (id: UrlFilteringProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="wildfireAnalysisProfile" /></td>
    <td><code>object</code></td>
    <td>The Advanced malware sandbox analysis configuration for the `SecurityProfile`. (id: WildfireAnalysisProfile)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_locations_security_profiles_list">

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
    <td>Immutable. Identifier. Name of the `SecurityProfile` resource. Format: `organizations/&#123;organization&#125;/locations/&#123;location&#125;/securityProfiles/&#123;security_profile&#125;` or `projects/&#123;project&#125;/locations/&#123;location&#125;/securityProfiles/&#123;security_profile&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Resource creation timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="customInterceptProfile" /></td>
    <td><code>object</code></td>
    <td>The custom network security in-band integration configuration for the `SecurityProfile`. (id: CustomInterceptProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="customMirroringProfile" /></td>
    <td><code>object</code></td>
    <td>The custom network security out-of-band integration configuration for the `SecurityProfile`. (id: CustomMirroringProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. An optional description of the profile. The maximum length is 512 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key-value pairs.</td>
</tr>
<tr>
    <td><CopyableCode code="threatPreventionProfile" /></td>
    <td><code>object</code></td>
    <td>The threat prevention configuration for the `SecurityProfile`. (id: ThreatPreventionProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Immutable. The single `ProfileType` that the `SecurityProfile` resource configures. (PROFILE_TYPE_UNSPECIFIED, THREAT_PREVENTION, CUSTOM_MIRRORING, CUSTOM_INTERCEPT, URL_FILTERING, WILDFIRE_ANALYSIS)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Last resource update timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="urlFilteringProfile" /></td>
    <td><code>object</code></td>
    <td>The URL filtering configuration for the `SecurityProfile`. (id: UrlFilteringProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="wildfireAnalysisProfile" /></td>
    <td><code>object</code></td>
    <td>The Advanced malware sandbox analysis configuration for the `SecurityProfile`. (id: WildfireAnalysisProfile)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_security_profiles_list">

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
    <td>Immutable. Identifier. Name of the `SecurityProfile` resource. Format: `organizations/&#123;organization&#125;/locations/&#123;location&#125;/securityProfiles/&#123;security_profile&#125;` or `projects/&#123;project&#125;/locations/&#123;location&#125;/securityProfiles/&#123;security_profile&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Resource creation timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="customInterceptProfile" /></td>
    <td><code>object</code></td>
    <td>The custom network security in-band integration configuration for the `SecurityProfile`. (id: CustomInterceptProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="customMirroringProfile" /></td>
    <td><code>object</code></td>
    <td>The custom network security out-of-band integration configuration for the `SecurityProfile`. (id: CustomMirroringProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. An optional description of the profile. The maximum length is 512 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels as key-value pairs.</td>
</tr>
<tr>
    <td><CopyableCode code="threatPreventionProfile" /></td>
    <td><code>object</code></td>
    <td>The threat prevention configuration for the `SecurityProfile`. (id: ThreatPreventionProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Immutable. The single `ProfileType` that the `SecurityProfile` resource configures. (PROFILE_TYPE_UNSPECIFIED, THREAT_PREVENTION, CUSTOM_MIRRORING, CUSTOM_INTERCEPT, URL_FILTERING, WILDFIRE_ANALYSIS)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Last resource update timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="urlFilteringProfile" /></td>
    <td><code>object</code></td>
    <td>The URL filtering configuration for the `SecurityProfile`. (id: UrlFilteringProfile)</td>
</tr>
<tr>
    <td><CopyableCode code="wildfireAnalysisProfile" /></td>
    <td><code>object</code></td>
    <td>The Advanced malware sandbox analysis configuration for the `SecurityProfile`. (id: WildfireAnalysisProfile)</td>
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
    <td><a href="#organizations_locations_security_profiles_get"><CopyableCode code="organizations_locations_security_profiles_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-security_profiles_id"><code>security_profiles_id</code></a></td>
    <td></td>
    <td>Gets details of a single security profile.</td>
</tr>
<tr>
    <td><a href="#projects_locations_security_profiles_get"><CopyableCode code="projects_locations_security_profiles_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-security_profiles_id"><code>security_profiles_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single security profile.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_security_profiles_list"><CopyableCode code="organizations_locations_security_profiles_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists security profile resources in a given organization and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_security_profiles_list"><CopyableCode code="projects_locations_security_profiles_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists security profiles in a given project and location.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_security_profiles_create"><CopyableCode code="organizations_locations_security_profiles_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a></td>
    <td><a href="#parameter-security_profile_id"><code>security_profile_id</code></a></td>
    <td>Creates a new security profile in a given organization and location.</td>
</tr>
<tr>
    <td><a href="#projects_locations_security_profiles_create"><CopyableCode code="projects_locations_security_profiles_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-security_profile_id"><code>security_profile_id</code></a></td>
    <td>Creates a new security profile in a given project and location.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_security_profiles_patch"><CopyableCode code="organizations_locations_security_profiles_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-security_profiles_id"><code>security_profiles_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single security profile.</td>
</tr>
<tr>
    <td><a href="#projects_locations_security_profiles_patch"><CopyableCode code="projects_locations_security_profiles_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-security_profiles_id"><code>security_profiles_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the parameters of a single security profile.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_security_profiles_delete"><CopyableCode code="organizations_locations_security_profiles_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-security_profiles_id"><code>security_profiles_id</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a></td>
    <td>Deletes a single security profile.</td>
</tr>
<tr>
    <td><a href="#projects_locations_security_profiles_delete"><CopyableCode code="projects_locations_security_profiles_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-security_profiles_id"><code>security_profiles_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-etag"><code>etag</code></a></td>
    <td>Deletes a single security profile.</td>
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
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-security_profiles_id">
    <td><CopyableCode code="security_profiles_id" /></td>
    <td><code>string</code></td>
    <td> (wire: securityProfilesId)</td>
</tr>
<tr id="parameter-etag">
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td></td>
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
<tr id="parameter-security_profile_id">
    <td><CopyableCode code="security_profile_id" /></td>
    <td><code>string</code></td>
    <td> (wire: securityProfileId)</td>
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
    defaultValue="organizations_locations_security_profiles_get"
    values={[
        { label: 'organizations_locations_security_profiles_get', value: 'organizations_locations_security_profiles_get' },
        { label: 'projects_locations_security_profiles_get', value: 'projects_locations_security_profiles_get' },
        { label: 'organizations_locations_security_profiles_list', value: 'organizations_locations_security_profiles_list' },
        { label: 'projects_locations_security_profiles_list', value: 'projects_locations_security_profiles_list' }
    ]}
>
<TabItem value="organizations_locations_security_profiles_get">

Gets details of a single security profile.

```sql
SELECT
name,
createTime,
customInterceptProfile,
customMirroringProfile,
description,
etag,
labels,
threatPreventionProfile,
type,
updateTime,
urlFilteringProfile,
wildfireAnalysisProfile
FROM google.networksecurity.security_profiles
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND security_profiles_id = '{{ security_profiles_id }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_security_profiles_get">

Gets details of a single security profile.

```sql
SELECT
name,
createTime,
customInterceptProfile,
customMirroringProfile,
description,
etag,
labels,
threatPreventionProfile,
type,
updateTime,
urlFilteringProfile,
wildfireAnalysisProfile
FROM google.networksecurity.security_profiles
WHERE locations_id = '{{ locations_id }}' -- required
AND security_profiles_id = '{{ security_profiles_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="organizations_locations_security_profiles_list">

Lists security profile resources in a given organization and location.

```sql
SELECT
name,
createTime,
customInterceptProfile,
customMirroringProfile,
description,
etag,
labels,
threatPreventionProfile,
type,
updateTime,
urlFilteringProfile,
wildfireAnalysisProfile
FROM google.networksecurity.security_profiles
WHERE organizations_id = '{{ organizations_id }}' -- required
AND locations_id = '{{ locations_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_security_profiles_list">

Lists security profiles in a given project and location.

```sql
SELECT
name,
createTime,
customInterceptProfile,
customMirroringProfile,
description,
etag,
labels,
threatPreventionProfile,
type,
updateTime,
urlFilteringProfile,
wildfireAnalysisProfile
FROM google.networksecurity.security_profiles
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="organizations_locations_security_profiles_create"
    values={[
        { label: 'organizations_locations_security_profiles_create', value: 'organizations_locations_security_profiles_create' },
        { label: 'projects_locations_security_profiles_create', value: 'projects_locations_security_profiles_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="organizations_locations_security_profiles_create">

Creates a new security profile in a given organization and location.

```sql
INSERT INTO google.networksecurity.security_profiles (
data__customInterceptProfile,
data__customMirroringProfile,
data__description,
data__labels,
data__name,
data__threatPreventionProfile,
data__type,
data__urlFilteringProfile,
data__wildfireAnalysisProfile,
organizations_id,
locations_id,
security_profile_id
)
SELECT 
'{{ customInterceptProfile }}',
'{{ customMirroringProfile }}',
'{{ description }}',
'{{ labels }}',
'{{ name }}',
'{{ threatPreventionProfile }}',
'{{ type }}',
'{{ urlFilteringProfile }}',
'{{ wildfireAnalysisProfile }}',
'{{ organizations_id }}',
'{{ locations_id }}',
'{{ security_profile_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="projects_locations_security_profiles_create">

Creates a new security profile in a given project and location.

```sql
INSERT INTO google.networksecurity.security_profiles (
data__customInterceptProfile,
data__customMirroringProfile,
data__description,
data__labels,
data__name,
data__threatPreventionProfile,
data__type,
data__urlFilteringProfile,
data__wildfireAnalysisProfile,
locations_id,
projectsId,
security_profile_id
)
SELECT 
'{{ customInterceptProfile }}',
'{{ customMirroringProfile }}',
'{{ description }}',
'{{ labels }}',
'{{ name }}',
'{{ threatPreventionProfile }}',
'{{ type }}',
'{{ urlFilteringProfile }}',
'{{ wildfireAnalysisProfile }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ security_profile_id }}'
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
- name: security_profiles
  props:
    - name: organizations_id
      value: "{{ organizations_id }}"
      description: Required parameter for the security_profiles resource.
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the security_profiles resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the security_profiles resource.
    - name: customInterceptProfile
      description: |
        The custom network security in-band integration configuration for the \`SecurityProfile\`.
      value:
        interceptEndpointGroup: "{{ interceptEndpointGroup }}"
    - name: customMirroringProfile
      description: |
        The custom network security out-of-band integration configuration for the \`SecurityProfile\`.
      value:
        mirroringEndpointGroup: "{{ mirroringEndpointGroup }}"
    - name: description
      value: "{{ description }}"
      description: |
        Optional. An optional description of the profile. The maximum length is 512 characters.
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Labels as key-value pairs.
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. Identifier. Name of the \`SecurityProfile\` resource. Format: \`organizations/{organization}/locations/{location}/securityProfiles/{security_profile}\` or \`projects/{project}/locations/{location}/securityProfiles/{security_profile}\`.
    - name: threatPreventionProfile
      description: |
        The threat prevention configuration for the \`SecurityProfile\`.
      value:
        antivirusOverrides:
          - action: "{{ action }}"
            protocol: "{{ protocol }}"
        severityOverrides:
          - action: "{{ action }}"
            severity: "{{ severity }}"
        threatOverrides:
          - action: "{{ action }}"
            threatId: "{{ threatId }}"
            type: "{{ type }}"
    - name: type
      value: "{{ type }}"
      description: |
        Immutable. The single \`ProfileType\` that the \`SecurityProfile\` resource configures.
      valid_values: ['PROFILE_TYPE_UNSPECIFIED', 'THREAT_PREVENTION', 'CUSTOM_MIRRORING', 'CUSTOM_INTERCEPT', 'URL_FILTERING', 'WILDFIRE_ANALYSIS']
    - name: urlFilteringProfile
      description: |
        The URL filtering configuration for the \`SecurityProfile\`.
      value:
        urlFilters:
          - filteringAction: "{{ filteringAction }}"
            priority: {{ priority }}
            urls: "{{ urls }}"
    - name: wildfireAnalysisProfile
      description: |
        The Advanced malware sandbox analysis configuration for the \`SecurityProfile\`.
      value:
        wildfireInlineCloudAnalysisRules:
          - action: "{{ action }}"
            customFileTypes:
              fileTypes:
                - "{{ fileTypes }}"
            direction: "{{ direction }}"
            fileSelectionMode: "{{ fileSelectionMode }}"
        wildfireInlineMlOverrides:
          - action: "{{ action }}"
            protocol: "{{ protocol }}"
        wildfireInlineMlSetting:
          fileExceptions:
            - filename: "{{ filename }}"
              partialHash: "{{ partialHash }}"
          inlineMlConfigs:
            - action: "{{ action }}"
              fileType: "{{ fileType }}"
        wildfireInlineMlSettings:
          - fileExceptions: "{{ fileExceptions }}"
            inlineMlConfigs: "{{ inlineMlConfigs }}"
        wildfireOverrides:
          - action: "{{ action }}"
            protocol: "{{ protocol }}"
        wildfireRealtimeLookup: {{ wildfireRealtimeLookup }}
        wildfireSubmissionRules:
          - customFileTypes:
              fileTypes:
                - "{{ fileTypes }}"
            direction: "{{ direction }}"
            fileSelectionMode: "{{ fileSelectionMode }}"
        wildfireThreatOverrides:
          - action: "{{ action }}"
            threatId: "{{ threatId }}"
    - name: security_profile_id
      value: "{{ security_profile_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="organizations_locations_security_profiles_patch"
    values={[
        { label: 'organizations_locations_security_profiles_patch', value: 'organizations_locations_security_profiles_patch' },
        { label: 'projects_locations_security_profiles_patch', value: 'projects_locations_security_profiles_patch' }
    ]}
>
<TabItem value="organizations_locations_security_profiles_patch">

Updates the parameters of a single security profile.

```sql
UPDATE google.networksecurity.security_profiles
SET 
data__customInterceptProfile = '{{ customInterceptProfile }}',
data__customMirroringProfile = '{{ customMirroringProfile }}',
data__description = '{{ description }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__threatPreventionProfile = '{{ threatPreventionProfile }}',
data__type = '{{ type }}',
data__urlFilteringProfile = '{{ urlFilteringProfile }}',
data__wildfireAnalysisProfile = '{{ wildfireAnalysisProfile }}'
WHERE 
organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND security_profiles_id = '{{ security_profiles_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
<TabItem value="projects_locations_security_profiles_patch">

Updates the parameters of a single security profile.

```sql
UPDATE google.networksecurity.security_profiles
SET 
data__customInterceptProfile = '{{ customInterceptProfile }}',
data__customMirroringProfile = '{{ customMirroringProfile }}',
data__description = '{{ description }}',
data__labels = '{{ labels }}',
data__name = '{{ name }}',
data__threatPreventionProfile = '{{ threatPreventionProfile }}',
data__type = '{{ type }}',
data__urlFilteringProfile = '{{ urlFilteringProfile }}',
data__wildfireAnalysisProfile = '{{ wildfireAnalysisProfile }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND security_profiles_id = '{{ security_profiles_id }}' --required
AND projectsId = '{{ projectsId }}' --required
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
    defaultValue="organizations_locations_security_profiles_delete"
    values={[
        { label: 'organizations_locations_security_profiles_delete', value: 'organizations_locations_security_profiles_delete' },
        { label: 'projects_locations_security_profiles_delete', value: 'projects_locations_security_profiles_delete' }
    ]}
>
<TabItem value="organizations_locations_security_profiles_delete">

Deletes a single security profile.

```sql
DELETE FROM google.networksecurity.security_profiles
WHERE organizations_id = '{{ organizations_id }}' --required
AND locations_id = '{{ locations_id }}' --required
AND security_profiles_id = '{{ security_profiles_id }}' --required
AND etag = '{{ etag }}'
;
```
</TabItem>
<TabItem value="projects_locations_security_profiles_delete">

Deletes a single security profile.

```sql
DELETE FROM google.networksecurity.security_profiles
WHERE locations_id = '{{ locations_id }}' --required
AND security_profiles_id = '{{ security_profiles_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND etag = '{{ etag }}'
;
```
</TabItem>
</Tabs>
